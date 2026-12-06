import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';

import { styled } from '@mui/material/styles';

type Props = {
  alertOpen: boolean;
  onEmpty: () => void;
  onToggleAlert: () => void;
};

const Alert = styled(Dialog)(() => ({
  fontFamily: '-apple-system, BlinkMacSystemFont, Roboto, sans-serif',
}));

export const AlertDialog = (props: Props) => (
  <Alert open={props.alertOpen} onClose={props.onToggleAlert}>
    <DialogTitle>ゴミ箱を空にしますか？</DialogTitle>
    <DialogContent>
      <DialogContentText>
        ゴミ箱の中のタスクはすべて完全に削除されます。
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button aria-label="alert-cancel" onClick={props.onToggleAlert}>
        キャンセル
      </Button>
      <Button aria-label="alert-ok" color="secondary" onClick={props.onEmpty}>
        空にする
      </Button>
    </DialogActions>
  </Alert>
);
