import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { BsChevronDown } from 'react-icons/bs'

interface Props{
    onSelectSortOrder:(sortOrder:string)=>void;
    sortOrder:string
}

const SortSelector = ({onSelectSortOrder,sortOrder}:Props) => {
    const sortOrders=[
        {value:'',label:'Relevance'},//value we send to our backend no value for relevance because its the default sort order
        {value:'-added',label:'Date added'},//value:-added because when user selects the sort order we want to show the newest games first so- used for reversing as from rawg api documentation
        {value:'name',label:'Name'},
        {value:'-released',label:'Release date'},
        {value:'-metacritic',label:'Popularity'},
        {value:'-rating',label:'Average rating'}
    ];
    const currentSortOrder=sortOrders.find(order=>order.value===sortOrder);
     return (  
        <Menu>
            <MenuButton as={Button} rightIcon={<BsChevronDown></BsChevronDown>}>Order by:{currentSortOrder?.label||'relevance'}</MenuButton>{/*as={Button} we want to render it as regular button*/}
            <MenuList>
                {sortOrders.map(order=><MenuItem onClick={()=>onSelectSortOrder(order.value)} key={order.value} value={order.value}>{order.label}</MenuItem>)}
            </MenuList>
               
        </Menu>
      )
}

export default SortSelector