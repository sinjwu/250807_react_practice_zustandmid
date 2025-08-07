import ThemeSwitcher from "./components/ThemeSwitcher";
import Counter from "./components/Counter";
import UserAge from "./components/UserAge";
import UserName from "./components/UserName";

const App = () => {
  return (
    <div>
      <div>
        <p>text</p>
        <button onClick={() => setTest(test + 1)}>TestButton</button>
      </div>
      <ThemeSwitcher />
      <Counter />
      <UserName />
      <UserAge />
    </div>
  );
};
export default App;
