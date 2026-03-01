import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'//Menu is a composite component so it can have different children
import React from 'react'
import { BsChevronDown } from 'react-icons/bs'
import usePlatforms from '../hooks/usePlatforms'
import { Platform } from '../hooks/useGames'

interface Props{
    onSelectPlatform:(platform:Platform)=>void;
    selectedPlatform:Platform|null;
}

const PlatformSelector = ({onSelectPlatform,selectedPlatform}:Props) => {
    const {data,error}=usePlatforms();
    if(error) return null;

  return (
    <Menu>
        <MenuButton as={Button} rightIcon={<BsChevronDown></BsChevronDown>}>{selectedPlatform?.name||'platforms'}</MenuButton>{/*as={Button} we want to render it as regular button*/}
        <MenuList>
           {data.map(platform=><MenuItem onClick={()=> onSelectPlatform(platform)} key={platform.id}>{platform.name}</MenuItem>)}
        </MenuList>
    </Menu>
  )
}

export default PlatformSelector