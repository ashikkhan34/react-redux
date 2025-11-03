import axios from "axios";

export const fetchUsers = async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/users");
  const data =  response.data;
  console.log(data)
  return data

};
