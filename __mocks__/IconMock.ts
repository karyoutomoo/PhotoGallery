import React from "react"
import { Text } from "react-native"

type IconProps = {
  name: string
  size?: number
  color?: string
}

const Icon: React.FC<IconProps> = ({ name, size, color }) => {
  return <Text>{`Icon: ${name} size:${size ?? ""} color:${color ?? ""}`}</Text>
}

export default Icon
