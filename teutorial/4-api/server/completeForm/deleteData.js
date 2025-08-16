export const deleteData = async (id, setData) => {
  const url = "http://192.168.29.126:3000/users";
  let result = await fetch(`${url}/${id}`, {
    method: "DELETE",
  });
  result = await result.json();
  if (result) {
    console.warn("User Deleted");
    getApiData(setData);
  }
};
