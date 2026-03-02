import { HStack, Switch, Text, useColorMode} from '@chakra-ui/react'//useColorMode-custom hook defined in chakra

const ColorModeSwitch = () => {
    const{toggleColorMode,colorMode}=useColorMode();//useColorMode returns an object with 2 properties we destructure that object and grab function callled togggleColorMode and colorMode which represents the current mode
  return (
    <HStack>
        <Switch colorScheme='green' isChecked={colorMode==='dark'} onChange={toggleColorMode}></Switch>
        <Text whiteSpace='nowrap'>Dark Mode</Text>{/*color mode dark aaga irundhaal switch will be checked*/}
    </HStack>
  )
}

export default ColorModeSwitch