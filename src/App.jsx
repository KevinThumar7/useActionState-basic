// import { useState } from 'react'

import { useActionState } from "react";

function App() {
  // const [count, setCount] = useState(0)
  
  const handleChange = (prevData, formData) => {
    let name = formData.get("name")
    let password = formData.get("password")
    const words = /^[a-zA-Z0-9]+$/i

    if (!name || name.length > 5) {
      return { error: "enter a username and it should be less than 5 char",name,password }
    } else if (!words.test(password)) {
      return { message: "enter a valid password or password should not contain other than alphabets or numericals",name,password}
    } else {
      alert("Sign Up Done")
    }
  }
  const [data, action, pending] = useActionState(handleChange);

  return (
    <>
      <h1>Hello</h1>
      <br />
      <br />
      <form action={action}>
        <input defaultValue={data?.name} type="text" placeholder="username" name="name" />
        <span>
          {
            data?.error && data?.error
          }
        </span>
        <br />
        <br />
        <input defaultValue={data?.password} type="text" placeholder="password" name="password" />
        <span>
          {
            data?.message && data?.message
          }
        </span>
        <br />
        <br />
        <button>Sign Up</button>
      </form>
    </>
  );
}

export default App;
