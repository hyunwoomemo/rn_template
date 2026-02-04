import React from 'react'
import Navigator from './navigator'
import { QueryProvider } from './query-provider'


export const Provider = ({children}: {children:React.ReactNode}) => {

  return (
    <QueryProvider>
      <Navigator>
      {children}
      </Navigator>
    </QueryProvider>
  )

}