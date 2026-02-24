import { useSelector, useDispatch } from "react-redux";
import { removeUserFromSpecialList } from "../../redux/userSlice";

const SelectedUsers = () => {
  const specialUsers = useSelector((state) => state.users.specialUsers);
  const dispatch = useDispatch();

  const handleRemoveUser = (user) => {
    dispatch(removeUserFromSpecialList(user));
  };

  return (
    <div>
      <h1 className="text-center font-bold text-2xl my-10">Selected Users</h1>
      <table className="w-4/5 mx-auto">
        <thead>
          <tr>
            <td className="font-bold text-purple-500">sl no</td>
            <td className="font-bold text-purple-500">Item</td>
            <td className="font-bold text-purple-500">Action</td>
          </tr>
        </thead>
        <tbody>
          {specialUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.title}</td>
              <td>
                <button onClick={() => handleRemoveUser(user)} className="font-bold text-red-700">
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SelectedUsers;