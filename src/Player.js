const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg w-72 m-4 overflow-hidden hover:scale-105 transition-transform duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-64 object-cover"
      />

      <div className="p-4 text-center">
        <h2 className="text-xl font-bold mb-2">{name}</h2>

        <p className="text-gray-700">
          <span className="font-semibold">Team:</span> {team}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Nationality:</span> {nationality}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Jersey #:</span> {jerseyNumber}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Age:</span> {age}
        </p>
      </div>
    </div>
  );
};

/* ✅ Default Props */
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300",
};

export default Player;
