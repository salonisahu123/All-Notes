import { useQuery } from "@tanstack/react-query";
import { fatchUsersData } from "../APIs/UsersApi";

const UserPage = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["users"],
    queryFn: fatchUsersData,
  });
  console.log(data);
  

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Error fetching users.</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">User Page</h1>

      {Array.isArray(data) && data.length > 0 ? (
        data.map((user) => (
          <div
            key={user.id}
            className="border border-gray-300 p-3 mb-2 rounded-lg shadow-sm"
          >
            <h2 className="font-semibold">
              {user.name.firstname} {user.name.lastname}
            </h2>
            <p>{user.email}</p>
          </div>
        ))
      ) : (
        <p>No user data found.</p>
      )}
    </div>
  );
};

export default UserPage;
