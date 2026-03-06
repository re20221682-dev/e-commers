import MainSlider from "./_components/mainsleder/MainSlider";
import CategorySlider from "./_components/category slider/CategorySlider";
import Prodact from "./products/page";

export default function Home() {
  return (<>
    <h1>home page</h1>
    <MainSlider />
    <CategorySlider/>
    <Prodact/>
  </>
  );
}
