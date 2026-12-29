import Spinner from "@/components/spinner/Spinner";

const loading = () => {
  return (
    <div className="flex items-center justify-center">
      <Spinner />
      <span>Loading...</span>
    </div>
  );
};
export default loading;
