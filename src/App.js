import React from "react";
import Table from "./components/Table";
import Form from "./components/Form";

function App() {
  return (
    <div className="p-4 max-w-screen-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">React Table with Form</h1>
      <Form />
      <Table />
    </div>
  );
}

export default App;
