function User() {
  const user = { name: "MAXIMILIAN SCHWARZMULLER", designation: "INSTRUCTOR" };

  return (
    <div
      style={{
        border: "4px solid #ccc",
        width: "400px",
        padding: "10px",
        borderRadius: "6px",
        textAlign: "center",
        backgroundColor: "light gold",
        boxShadow: "inherit",
      }}
    >
      <h2> {user.name}</h2>
      <h4> {user.designation}</h4>
    </div>
  );
}

export default User;
