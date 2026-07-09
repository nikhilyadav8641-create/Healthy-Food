const AddItem = ({onAdd}) => {
  return (
    <button
      type="button"
      className="btn btn-success addbtn"
      onClick={(event) => {
        console.log(event);
      }}
    >
      Add
    </button>
  );
};
export default AddItem;
