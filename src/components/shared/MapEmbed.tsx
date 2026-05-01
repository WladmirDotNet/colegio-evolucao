export default function MapEmbed() {
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-sm" style={{ height: 350 }}>
      <iframe
        src="https://maps.google.com/maps?q=Avenida+Deputado+M%C3%A1rcio+Marinho+5013+Pirangi+do+Norte+Parnamirim+RN&t=&z=16&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Localização do Colégio Evolução"
      />
    </div>
  );
}
