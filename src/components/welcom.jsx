const WelCome = ({ getPost }) => {
  return (
    <>
      <h1>there is no post</h1>
      <button type="button" className="btn btn-primary" onClick={getPost}>
        Get Posts
      </button>
    </>
  );
};
export default WelCome;
