import useUserStore from "../store/userStore";

const UserName = () => {
  const name = useUserStore((state) => state.user.name);
  const setName = useUserStore((state) => state.setName);
  return (
    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
  );
};
export default UserName;
