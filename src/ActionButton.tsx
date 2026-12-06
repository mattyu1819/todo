import Fab from '@mui/material/Fab';
import Icon from '@mui/material/Icon';

import { styled } from '@mui/material/styles';

type Props = {
  todos: Todo[];
  filter: Filter;
  alertOpen: boolean;
  dialogOpen: boolean;
  onToggleAlert: () => void;
  onToggleDialog: () => void;
};

const FabButton = styled(Fab)({
  position: 'fixed',
  right: 15,
  bottom: 15,
});

export const ActionButton = (props: Props) => {
  const removed = props.todos.filter((todo) => todo.removed).length !== 0;

  if (props.filter === 'removed') {
    return (
      <FabButton
        aria-label="todo-trash"
        color="secondary"
        onClick={props.onToggleAlert}
        disabled={!removed || props.alertOpen}
      >
        <Icon>delete</Icon>
      </FabButton>
    );
  }

  return (
    <FabButton
      aria-label="todo-add"
      color="secondary"
      onClick={props.onToggleDialog}
      disabled={props.dialogOpen}
    >
      <Icon>create</Icon>
    </FabButton>
  );
};
