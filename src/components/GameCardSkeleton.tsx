import { Card, CardBody, Skeleton, SkeletonText } from '@chakra-ui/react'

const GameCardSkeleton = () => {
  return (
    <Card>
        <Skeleton height='200px'></Skeleton>{/*Skeleton is like a placeholder for an image that has been loaded*/}
        <CardBody><SkeletonText></SkeletonText></CardBody>  
    </Card>
  )
}

export default GameCardSkeleton