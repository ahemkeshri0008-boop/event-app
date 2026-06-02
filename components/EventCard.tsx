export default function EventCard({ event, onClick }: any) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden 
                    hover:shadow-xl hover:scale-105 transition duration-300">

      <img
        src={event.image}
        alt={event.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold mb-1">{event.title}</h2>
        
        <p className="text-sm text-gray-500 mb-2">
          {event.date}
        </p>

        <p className="text-gray-700 text-sm mb-3">
          {event.description}
        </p>

        
        <button
          onClick={() => onClick && onClick(event)}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Learn More
        </button>
      </div>
    </div>
  );
}