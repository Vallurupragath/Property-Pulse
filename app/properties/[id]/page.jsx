// 'use client';
// import { useRouter,useParams ,useSearchParams,usePathname} from "next/navigation";
const PropertyPage = ({params}) => {
    // const router = useRouter()
    // const params = useParams()
    // const serachParams = useSearchParams()
    // const pathname = usePathname()
    return (  
        <div>
            {/* <button onClick = {()=>router.replace('/')}>Go home</button> */}
            {/* Property Page {params.id} */}
              {/* Property Page {serachParams.get('name')} */}
                Property Page {params.id}
        </div>
    );
}
 
export default PropertyPage;