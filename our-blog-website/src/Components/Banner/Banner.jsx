import './Banner.css';
function Banner(){
  return(
    <>
    <div className='banner-div'>
      <div className='overlay'>
        <h1 id='banner-title'>Welcome to BeyondLines</h1>
      </div>
    <img src="/media/Banner.jpg" al
    t="" width={'100%'}  height={'650px'} style={{objectFit:'cover'}}/>
    </div>
    </>
  )
}
export default Banner;