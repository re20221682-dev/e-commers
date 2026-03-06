import getAllCategories from '@/app/api/getAllCategories'
import MySlider from '@/components/MySlider/MySlider'
export default async function CategorySlider() {
const data =await getAllCategories();
console.log(data);
const dataImgs= data.map((Categ:any) => Categ.image)
    return (
    <div className='w-[80%] my-10 mx-auto '>
      <MySlider imgList ={dataImgs} slidesperView={7}/>
    </div>
  )
}
