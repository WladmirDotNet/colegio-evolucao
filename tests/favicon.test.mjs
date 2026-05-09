import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { inflateSync } from 'node:zlib';

const PNG_SIGNATURE = '89504e470d0a1a0a';
const ASSETS = {
  sourceLogo: 'public/logo-icone.png',
  favicon: 'src/app/favicon.ico',
  icon: 'src/app/icon.png',
  appleIcon: 'src/app/apple-icon.png',
};

function fileBuffer(path) {
  const stat = statSync(path);
  assert.ok(stat.size > 0, `${path} should be non-empty`);
  return readFileSync(path);
}

function readPngMetadata(buffer, path = 'PNG') {
  assert.equal(buffer.subarray(0, 8).toString('hex'), PNG_SIGNATURE, `${path} should have a PNG signature`);
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  const bitDepth = buffer.readUInt8(24);
  const colorType = buffer.readUInt8(25);
  const compression = buffer.readUInt8(26);
  const filter = buffer.readUInt8(27);
  const interlace = buffer.readUInt8(28);
  return { width, height, bitDepth, colorType, compression, filter, interlace };
}

function pngChunks(buffer) {
  const chunks = [];
  let offset = 8;
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.subarray(offset + 4, offset + 8).toString('ascii');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    chunks.push({ type, data: buffer.subarray(dataStart, dataEnd) });
    offset = dataEnd + 4;
    if (type === 'IEND') break;
  }
  return chunks;
}

function paethPredictor(left, above, upperLeft) {
  const estimate = left + above - upperLeft;
  const distanceLeft = Math.abs(estimate - left);
  const distanceAbove = Math.abs(estimate - above);
  const distanceUpperLeft = Math.abs(estimate - upperLeft);
  if (distanceLeft <= distanceAbove && distanceLeft <= distanceUpperLeft) return left;
  if (distanceAbove <= distanceUpperLeft) return above;
  return upperLeft;
}

function decodeRgbaPng(buffer, path) {
  const metadata = readPngMetadata(buffer, path);
  assert.equal(metadata.bitDepth, 8, `${path} should be an 8-bit PNG`);
  assert.equal(metadata.colorType, 6, `${path} should be an RGBA PNG`);
  assert.equal(metadata.compression, 0, `${path} should use standard PNG compression`);
  assert.equal(metadata.filter, 0, `${path} should use standard PNG filtering`);
  assert.equal(metadata.interlace, 0, `${path} should not be interlaced`);

  const bytesPerPixel = 4;
  const rowLength = metadata.width * bytesPerPixel;
  const idat = Buffer.concat(pngChunks(buffer).filter((chunk) => chunk.type === 'IDAT').map((chunk) => chunk.data));
  assert.ok(idat.length > 0, `${path} should contain IDAT image data`);
  const inflated = inflateSync(idat);
  const pixels = Buffer.alloc(metadata.height * rowLength);

  let inputOffset = 0;
  for (let y = 0; y < metadata.height; y += 1) {
    const filterType = inflated[inputOffset];
    inputOffset += 1;
    const row = inflated.subarray(inputOffset, inputOffset + rowLength);
    inputOffset += rowLength;
    const previousRowOffset = (y - 1) * rowLength;
    const outputRowOffset = y * rowLength;

    for (let x = 0; x < rowLength; x += 1) {
      const raw = row[x];
      const left = x >= bytesPerPixel ? pixels[outputRowOffset + x - bytesPerPixel] : 0;
      const above = y > 0 ? pixels[previousRowOffset + x] : 0;
      const upperLeft = y > 0 && x >= bytesPerPixel ? pixels[previousRowOffset + x - bytesPerPixel] : 0;

      let value;
      if (filterType === 0) value = raw;
      else if (filterType === 1) value = raw + left;
      else if (filterType === 2) value = raw + above;
      else if (filterType === 3) value = raw + Math.floor((left + above) / 2);
      else if (filterType === 4) value = raw + paethPredictor(left, above, upperLeft);
      else assert.fail(`${path} uses unsupported PNG filter type ${filterType}`);

      pixels[outputRowOffset + x] = value & 0xff;
    }
  }

  return { ...metadata, pixels };
}

function rgbaStats(decoded) {
  let nonTransparent = 0;
  let red = 0;
  let green = 0;
  let blue = 0;
  let minX = decoded.width;
  let minY = decoded.height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < decoded.height; y += 1) {
    for (let x = 0; x < decoded.width; x += 1) {
      const offset = (y * decoded.width + x) * 4;
      const alpha = decoded.pixels[offset + 3];
      if (alpha === 0) continue;
      nonTransparent += 1;
      red += decoded.pixels[offset];
      green += decoded.pixels[offset + 1];
      blue += decoded.pixels[offset + 2];
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }

  assert.ok(nonTransparent > 0, 'icon image should contain visible pixels');
  return {
    nonTransparent,
    coverage: nonTransparent / (decoded.width * decoded.height),
    averageRgb: [red / nonTransparent, green / nonTransparent, blue / nonTransparent],
    bounds: { minX, minY, maxX, maxY },
  };
}

function assertLogoDerivedPng(path, expectedSize, sourceStats) {
  const decoded = decodeRgbaPng(fileBuffer(path), path);
  assert.equal(decoded.width, expectedSize, `${path} should have the expected width`);
  assert.equal(decoded.height, expectedSize, `${path} should have the expected height`);

  const stats = rgbaStats(decoded);
  assert.ok(stats.coverage > 0.08, `${path} should contain the visible logo artwork`);
  assert.ok(stats.coverage < 0.9, `${path} should preserve transparent padding around the non-square logo`);

  const [sourceR, sourceG, sourceB] = sourceStats.averageRgb;
  const [actualR, actualG, actualB] = stats.averageRgb;
  const colorDelta = Math.hypot(sourceR - actualR, sourceG - actualG, sourceB - actualB);
  assert.ok(colorDelta < 12, `${path} should preserve the source logo colors; delta was ${colorDelta.toFixed(2)}`);
}

function parseIco(buffer) {
  assert.equal(buffer.readUInt16LE(0), 0, 'ICO reserved field should be zero');
  assert.equal(buffer.readUInt16LE(2), 1, 'ICO type should be icon');
  const count = buffer.readUInt16LE(4);
  assert.ok(count > 0, 'ICO should contain at least one image');

  const entries = [];
  for (let index = 0; index < count; index += 1) {
    const offset = 6 + index * 16;
    const width = buffer.readUInt8(offset) || 256;
    const height = buffer.readUInt8(offset + 1) || 256;
    const planes = buffer.readUInt16LE(offset + 4);
    const bitCount = buffer.readUInt16LE(offset + 6);
    const byteLength = buffer.readUInt32LE(offset + 8);
    const imageOffset = buffer.readUInt32LE(offset + 12);
    const image = buffer.subarray(imageOffset, imageOffset + byteLength);
    entries.push({ width, height, planes, bitCount, byteLength, imageOffset, image });
  }
  return entries;
}

test('favicon asset files exist and use the expected image formats', () => {
  const sourceLogo = readPngMetadata(fileBuffer(ASSETS.sourceLogo), ASSETS.sourceLogo);
  assert.deepEqual(
    { width: sourceLogo.width, height: sourceLogo.height, colorType: sourceLogo.colorType },
    { width: 469, height: 385, colorType: 6 },
    'canonical header logo dimensions should remain stable',
  );

  assert.deepEqual(readPngMetadata(fileBuffer(ASSETS.icon), ASSETS.icon), {
    width: 512,
    height: 512,
    bitDepth: 8,
    colorType: 6,
    compression: 0,
    filter: 0,
    interlace: 0,
  });
  assert.deepEqual(readPngMetadata(fileBuffer(ASSETS.appleIcon), ASSETS.appleIcon), {
    width: 180,
    height: 180,
    bitDepth: 8,
    colorType: 6,
    compression: 0,
    filter: 0,
    interlace: 0,
  });
});

test('favicon.ico contains PNG icon resources for common browser sizes', () => {
  const entries = parseIco(fileBuffer(ASSETS.favicon));
  const sizes = entries.map((entry) => `${entry.width}x${entry.height}`).sort();
  assert.deepEqual(sizes, ['16x16', '32x32', '48x48', '64x64']);

  for (const entry of entries) {
    assert.equal(entry.planes, 1, 'ICO entry should declare one color plane');
    assert.equal(entry.bitCount, 32, 'ICO entry should declare 32-bit color');
    const metadata = readPngMetadata(entry.image, `favicon ${entry.width}x${entry.height}`);
    assert.equal(metadata.width, entry.width, 'embedded PNG width should match the ICO directory');
    assert.equal(metadata.height, entry.height, 'embedded PNG height should match the ICO directory');
  }
});

test('generated favicon PNGs are derived from the canonical colored header logo', () => {
  const sourceStats = rgbaStats(decodeRgbaPng(fileBuffer(ASSETS.sourceLogo), ASSETS.sourceLogo));
  assertLogoDerivedPng(ASSETS.icon, 512, sourceStats);
  assertLogoDerivedPng(ASSETS.appleIcon, 180, sourceStats);

  const [smallestFavicon] = parseIco(fileBuffer(ASSETS.favicon));
  const faviconStats = rgbaStats(decodeRgbaPng(smallestFavicon.image, 'favicon 16x16'));
  assert.ok(faviconStats.coverage > 0.08, 'small browser favicon should contain visible logo artwork');
});

test('source code points icons at the canonical logo-derived app icon resources', () => {
  const header = readFileSync('src/components/layout/Header.tsx', 'utf8');
  assert.match(header, /src="\/colegio-evolucao\/logo-icone\.png"/, 'Header should keep using the canonical logo icon');

  const footer = readFileSync('src/components/layout/Footer.tsx', 'utf8');
  assert.match(footer, /src="\/colegio-evolucao\/logo-icone\.png"/, 'Footer should keep using the canonical logo icon');

  const layout = readFileSync('src/app/layout.tsx', 'utf8');
  if (/\bicons\s*:/.test(layout) || /metadata\.icons/.test(layout)) {
    const allowedIconTargets = ['favicon.ico', 'icon.png', 'apple-icon.png'];
    const referencedIconTargets = [...layout.matchAll(/["'`]([^"'`]*(?:favicon\.ico|icon\.png|apple-icon\.png)[^"'`]*)["'`]/g)].map(
      (match) => match[1],
    );
    assert.ok(referencedIconTargets.length > 0, 'explicit metadata.icons should reference favicon resources');
    assert.deepEqual(
      [...new Set(referencedIconTargets)].sort(),
      [
        '/colegio-evolucao/apple-icon.png',
        '/colegio-evolucao/favicon.ico',
        '/colegio-evolucao/icon.png',
      ],
      'explicit metadata.icons should use basePath-prefixed favicon URLs for static export',
    );
    for (const target of referencedIconTargets) {
      assert.ok(
        allowedIconTargets.some((allowedTarget) => target.endsWith(allowedTarget)),
        `metadata.icons should only point to new favicon resources, found ${target}`,
      );
    }
  }
});
