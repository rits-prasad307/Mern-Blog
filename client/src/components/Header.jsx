import { Button, Navbar, NavbarCollapse, NavbarLink, NavbarToggle, TextInput } from 'flowbite-react';
import { Link , useLocation} from 'react-router-dom';
import {AiOutlineSearch} from 'react-icons/ai'
import { FaMoon } from 'react-icons/fa';


export default function Header() {
  const path = useLocation().pathname;

  return (
    <Navbar className="border-b-2">
        <Link to="/" className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white">
          <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white font-bold">
            Common Table
          </span>
          📖✒️
        </Link>
        <form>
          <TextInput
            type="text"
            placeholder="Search..."
            rightIcon={AiOutlineSearch}
            className=" hidden lg:inline border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"/>
        </form>
        <Button className='w-14 h-10 lg:hidden ml-2' color="light" pill>
          <AiOutlineSearch />
        </Button>
        <div className="flex items-center gap-2 md:order-2">
          <Button className="w-12 h-10 hidden sm:inline" color="light" pill>
            <FaMoon />
          </Button>
          <Link to="/sign-in">
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white" pill outline={false}>
              Sign In
            </Button>
          </Link>
          <NavbarToggle/>
        </div>
        <NavbarCollapse>
          <NavbarLink active={path === '/'} as={'div'}>
            <Link to='/'>Home</Link>
          </NavbarLink>
          <NavbarLink active={path === '/about'} as={'div'}>
            <Link to='/about'>About</Link>
          </NavbarLink>
          <NavbarLink active={path === '/projects'} as={'div'}>
            <Link to='/projects'>Projects</Link>
          </NavbarLink>
        </NavbarCollapse>   
    </Navbar>
  )
}
