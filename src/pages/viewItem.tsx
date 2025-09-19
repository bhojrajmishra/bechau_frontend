import { useParams } from "react-router-dom";

const ViewItem = () => {
  const params = useParams();

  return (
    <>
      <div>This is view item page {params.id}</div>
    </>
  );
};
export default ViewItem;
