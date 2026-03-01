import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'//Menu is a composite component so it can have different children
import React from 'react'
import { BsChevronDown } from 'react-icons/bs'
import usePlatforms from '../hooks/usePlatforms'

const PlatformSelector = () => {
    const {data,error}=usePlatforms();
    if(error) return null;

  return (
    <Menu>
        <MenuButton as={Button} rightIcon={<BsChevronDown></BsChevronDown>}>Platforms</MenuButton>{/*as={Button} we want to render it as regular button*/}
        <MenuList>
           {data.map(platform=><MenuItem key={platform.id}>{platform.name}</MenuItem>)}
        </MenuList>
    </Menu>
  )
}

export default PlatformSelector