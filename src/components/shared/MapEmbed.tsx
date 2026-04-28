export default function MapEmbed() {
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-sm" style={{ height: 350 }}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.0!2d-35.183!3d-5.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.%20Deputado%20M%C3%A1cio%20Marinho%2C%205013%2C%20Pirangi%20do%20Norte%2C%20RN!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr"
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
