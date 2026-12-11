import { StepList } from '../ui/StepList'
import { PointerText } from './PointerText'

export function HowToPlay() {
  return (
    <StepList
      steps={[
        'Start a fresh 5×5 card',
        <PointerText key="2" tap="Tap a square each time you spot that dog" click="Click a square each time you spot that dog" />,
        'Complete a row, column or diagonal to win',
      ]}
    />
  )
}
