function Message() {
  const name = "Saúl";
  if (name) return <h1>Hello World,this is a message, my name is {name}</h1>;
  return <h1>Hello World,this is a message, </h1>;
}

export default Message;
