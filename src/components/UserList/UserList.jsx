import { useState, useEffect } from "react";
const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users") //ruta api
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("error fetching data: ", error));
  }, []);

  return (
    <div>
      <h1>Lista de usuarios</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>Nombre: {user.name}</strong> - Email:{user.email}
            <p>Calle: {user.address.street}</p>
            <p>Habitacion: {user.address.suite}</p>
            <p>Ciudad: {user.address.city}</p>
            <p>Código Postal: {user.address.zipcode}</p>
            <strong>Ubication:</strong>
            <p>Latitud: {user.address.geo.lat}</p>
            <p>Lonjitud: {user.address.geo.lng}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
