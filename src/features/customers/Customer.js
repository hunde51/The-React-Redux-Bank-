import { useSelector } from "react-redux";

function Customer() {
  const customers = useSelector((store) => store.customer.fullName);

  return <h2>👋 Welcome, {customers}</h2>;
}

export default Customer;
