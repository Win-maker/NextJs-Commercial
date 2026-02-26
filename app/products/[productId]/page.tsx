

const page = async ({params}:{params: Promise<{productId : string}>}) => {


    const {productId} = await params;
  return (
    <div>
      This is {productId} detail page
    </div>
  )
}

export default page
