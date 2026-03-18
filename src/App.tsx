import { RolMap, RolMapProvider } from "./lib";

function App() {
  return (
    <>
      <RolMapProvider>
        <RolMap
          style={{ height: "100vh" }}
          viewOptions={{ center: [0, 0], zoom: 2 }}
        />
      </RolMapProvider>
    </>
  );
}

export default App;
