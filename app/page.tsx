import axios from "axios";

async function getUserDeatils() {
  const response = await axios.get("http://localhost:3000/api/user");
  return response.data;
}

// async component

export default async function Home() {
  const userDeatils = await getUserDeatils();

  return (
    <div className="flex flex-col justify-center h-screen">
      <div className="flex  justify-center">
        <div className="border p-8 rounded">
          <div>{userDeatils.username}</div>

          {userDeatils.password}
        </div>
      </div>
    </div>
  );
}
