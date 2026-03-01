import {FaWindows,FaPlaystation,FaXbox,FaApple,FaLinux,FaAndroid} from 'react-icons/fa';//fa-font awesome
import {MdPhoneIphone } from 'react-icons/md'; //md-material design
import {SiNintendo} from 'react-icons/si';//mosh is not sure about si
import {BsGlobe} from 'react-icons/bs'; //bs-bootstrap
import { HStack, Icon } from '@chakra-ui/react'
import { Platform } from '../hooks/useGames'
import { IconType } from 'react-icons';

interface Props{
    platforms:Platform[]
}

const PlatformIconList = ({platforms}:Props) => {
    const iconMap:{[key:string]:IconType}={//[{[key:string] is index signature icon map is annotated with object that can have any number of string keys}]
        //name:PlayStation
        //slug:playstation(all in small letters)
        pc:FaWindows,
        playstation:FaPlaystation,
        Xbox:FaXbox,
        nintendo:SiNintendo,
        mac:FaApple,
        linux:FaLinux,
        android:FaAndroid,
        ios:MdPhoneIphone,
        web:BsGlobe
    }
  return (
    <HStack marginY={1}> {/*numeric value without postfix (ie,10) it will be a multiple of theme.space ie., default space in chakra is 4px so if you give 10 4*10=40px*,its better to use numeric values to be consistent through our application but sometimes if you want precise control use exact pixel value*/}
       {platforms.map((platform)=>(
        <Icon key={platform.id} as={iconMap[platform.slug]} color='gray.500'></Icon>
       ))}    
    </HStack>
  )
}

export default PlatformIconList