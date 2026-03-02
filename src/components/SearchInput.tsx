import { Input, InputGroup, InputLeftElement } from '@chakra-ui/react'
import { useRef } from 'react'
import { BsSearch } from 'react-icons/bs'

interface Props{
    onSearch:(searchText:string)=>void;
}

const SearchInput = ({onSearch}:Props) => {
    const ref=useRef<HTMLInputElement>(null);
  return (
    <form onSubmit={(event)=>{
        event.preventDefault();//to prevent the form from being posted to server
        if(ref.current) onSearch(ref.current.value);
    }}>
        <InputGroup>
          <InputLeftElement children={<BsSearch></BsSearch>}></InputLeftElement>
           <Input ref={ref} borderRadius={20} placeholder='Search games...' variant='filled'></Input>{/*variant:filled to make input box little nicer*/}
        </InputGroup>
    </form>
  )
}

export default SearchInput