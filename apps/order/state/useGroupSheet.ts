import { useSheetParam } from '../shell/hooks'

/** Which of the two group order sheets is up, on Store or Cart. */
export const useGroupSheet = () => useSheetParam<'start' | 'invite'>('group')
