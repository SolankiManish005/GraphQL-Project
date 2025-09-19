import logo from "./logo.svg";
import { ApolloClient, InMemoryCache, gql } from "@apollo/client";
import {useQuery} from "@apollo/client/react"

// const client = new ApolloClient({
//   uri: "http://localhost:8000/graphql",
//   cache: new InMemoryCache(),
// });

const query = gql `
    query GetTodosWithUser {
    getTodos {
      id
      title
      completed
      user {
        name
        email
        phone
      }
    }
  }
  `;

function App() {
  const {data, loading} = useQuery(query)

  console.log(data, "data================");
  

  if(loading) return <h1>Loading...</h1>

  return (
    <div className="App">
        {/* {JSON.stringify(data)} */}

        <table>
          <tbody>
            {data.getTodos.map((todo)=>(
                <tr key={todo.id}>
                    <td>{todo.title}</td>
                    <td>{todo?.user?.name}</td>
                </tr>
            ))}
          </tbody>
        </table>
    </div>
  );
}

export default App;
