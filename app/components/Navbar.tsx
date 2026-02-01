import Image from "next/image"
import Link from 'next/link';
export const Navbar = () =>{
    return(<div className="flex justify-between items-center pl-10 pr-10 transparent ">
        <Image src="/nike (1).png" alt="" width={50} height={50}></Image>
        <div className="rounded-[200px] flex gap-25 text-black justify-center text-center items-center border-black border border-1px h-[40px] w-1/2">
        <Link href="">Men</Link>
        <Link href="">Women</Link>
        <Link href="">Kids</Link>
        <Link href="">Sale</Link>
        <Link href="">Featured</Link></div>
        <div className="text-black">ham</div>
    </div>)
}