import Header from "../pages/header/Header";

const Page = ({ children }) => {
  return (
    <div style={{ backgroundColor: "rgb(251,251,252)" }}>
      <Header />
      <PageContent>{children}</PageContent>
    </div>
  );
};

const PageContent = ({ children }) => {
  return <div style={{ padding: "16px" }}>{children}</div>;
};

export default Page;
