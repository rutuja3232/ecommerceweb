const MyAccount = () => {
  const user = {
    name: "Sophie Williams", 
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    github: "https://github.com/sophiew123",
    username: "@sophiew123"
  };

  return (
    <div className="pt-10 flex justify-center px-4">
      <div className="w-full max-w-3xl ">

        <div className="mb-6">
          <h2 className="font-medium text-center">
            My Account
          </h2>
        </div>

        <div className="border rounded-lg p-6 sm:p-10 w-full text-center">

          <p className="mb-6 text-base sm:text-lg font-semibold">Created by:</p>

          <div className="flex justify-center mb-6">
            <img
              src={user.image}
              alt={user.name}
              className="w-40 h-40 sm:w-60 sm:h-60 rounded-full border-2 border-black object-cover filter grayscale"
            />
          </div>

          <p className="text-md sm:text-lg font-semibold mb-2">{user.name}</p>

          <a
            href={user.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm sm:text-base text-blue-600 hover:underline"
          >
            {user.username}
          </a>

        </div>
      </div>
    </div>
  );
};

export default MyAccount;