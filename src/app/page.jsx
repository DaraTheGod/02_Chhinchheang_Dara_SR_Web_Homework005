import Header from "@/components/Header";
import LeftSideBar from "@/components/LeftSideBar";
import ProductList from "@/components/ProductList";

export default function Home() {
  return (
    <div className="bg-[#0a0f17] h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <div className="w-80 bg-[#12171e] border border-white/10 m-4 rounded-2xl p-4 overflow-y-auto">
          <LeftSideBar />
        </div>
        <div className="flex-1 py-4 text-white overflow-y-auto">
          <ProductList />
        </div>
      </div>
    </div>
  );
}