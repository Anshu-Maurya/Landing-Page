import Card2 from "./card2";
function Header2(){
    return(
        <div  className="bg-amber-50 mb-25 mt-[-70px] py-19">
            <div className="flex justify-center  flex-col items-center">
                <h2 className=" text-3xl md:text-4xl font-semibold text-center">Our latest work</h2>


                <p className="text-gray-500 mt-5 text-center px-4 max-w-[600px]">Whether you're launching a new business or looking to elevate your existing brand</p>

            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 max-w-[1200px] mx-auto  cursor-pointer justify-items-center">
                             <Card2
                                 img="https://brightmatter.vercel.app/assets/work1-_qsWrYIV.jpg"
                                 title="E-commerce Website"
                                 item='Developed a fully responsive and high-performance e-commerce platform.'
                             />
               <Card2 
               img="https://brightmatter.vercel.app/assets/work2-B8B5H6zp.jpg"
               title='Social Media Campaign'
               item='Designed and executed a 3-month digital marketing campaign'
               />
               <Card2
               img="https://brightmatter.vercel.app/assets/work3-Cpi4l7um.jpg"
               title='Fitness App'
               item='Built a web application for a local Gym service'
               />
               <Card2
               img='https://brightmatter.vercel.app/assets/work4-y7j4AIqB.jpg'
               title='Organic Skincare'
               item='Created a complete brand identity including logo, packaging for a new organic skincare startup,'
               />
               <Card2
               img='https://brightmatter.vercel.app/assets/work5-ChOy6pUy.jpg'
               title='B2B Company'
               item='Built a custom CRM system to streamline lead tracking, sales analytics.'
               />
               <Card2
               img='https://brightmatter.vercel.app/assets/work6-y8dY1Tsp.jpg'
               title='Website Redesign for Educational Institute '
               item='Redesigned and optimized the website of an educational institute'
               />
              
            </div>
           
        </div>
    );
}

export default Header2;