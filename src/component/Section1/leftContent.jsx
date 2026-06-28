import 'remixicon/fonts/remixicon.css'
import TextBox from './textBox';
import ArrowDiv from './arrowDiv';
const leftContent = () => {
  return (
    <div className=' w-1/4 h-full px-3 flex flex-col justify-between py-5'>
      <TextBox/>
      <ArrowDiv/>
    </div>
  )
}
export default leftContent;