import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addUserToSpecialList } from "../../redux/userSlice";

const ListOfItems = () => {
  const [userList, setUserList] = useState([]);
  const dispatch = useDispatch();

  const fetchData = async () => {
    const data = await fetch(`https://jsonplaceholder.typicode.com/todos`);
    const jsonData = await data.json();
    setUserList(jsonData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddToSpecialList = (user) => {
    dispatch(addUserToSpecialList(user));
  };

  return (
    <div>
      <table className="w-4/5 mx-auto">
        <thead>
          <tr>
            <td className="font-bold text-purple-500">sl no</td>
            <td className="font-bold text-purple-500">Item</td>
            <td className="font-bold text-purple-500">Action</td>
          </tr>
        </thead>
        <tbody>
          {userList?.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.title}</td>
                <td>
                  <button onClick={() => handleAddToSpecialList(user)} className="cursor-pointer font-bold text-green-600 hover:text-green-800">
                    Add to Special List
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ListOfItems;