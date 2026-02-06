

// Card Component
const CardComponent = ({ name, email, password , index}) => {
  return (
    <div className="mt-6 w-80 bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        User Info {index+1}
      </h1>
      <div className="space-y-3">
        <div>
          <h2 className="text-sm text-gray-500">Name</h2>
          <p className="text-lg font-medium text-gray-800">{name}</p>
        </div>
        <div>
          <h2 className="text-sm text-gray-500">Email</h2>
          <p className="text-lg font-medium text-gray-800">{email}</p>
        </div>
        <div>
          <h2 className="text-sm text-gray-500">Password</h2>
          <p className="text-lg font-medium text-gray-800">{password}</p>
        </div>
      </div>
    </div>
  );
};
export default CardComponent;