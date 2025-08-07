import useUserStore from "../store/userStore";

const UserAge = () => {
  const age = useUserStore((state) => state.user.age);
  const setAge = useUserStore((state) => state.setAge);
  return (
    <p>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(+e.target.value)}
      />
    </p>
  );
};
export default UserAge;
