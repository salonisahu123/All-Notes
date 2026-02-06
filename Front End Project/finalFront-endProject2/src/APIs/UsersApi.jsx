// import { axiosInstance } from "../config/AxiosInstance";

// export const fatchUsersData = async() => {
//     try {
//       let res = await axiosInstance.get("/user")

//       if (res) {
//         return res.data;
//       }

//     } catch (error) {
//       console.log("error in user api", error);
      
//     }
//   } 


import { axiosInstance } from "../config/AxiosInstance";

export const fatchUsersData = async () => {
  try {
    const res = await axiosInstance.get("/users"); // ✅ plural 'users'
    return res.data;
  } catch (error) {
    console.error("Error in user API:", error);
    return []; // ✅ safe fallback
  }
};