export const getApiData = async (setData) => {
  try {
    const url = "http://192.168.29.126:3000/users";
    let result = await fetch(url);
    result = await result.json();
    setData(result);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
