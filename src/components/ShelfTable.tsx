import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Paper,
  TableContainer
} from "@mui/material"

import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"

import { Shelf } from "../types/Shelf"
import FillRateBar from "./FillRateBar"

interface Props {
  shelves: Shelf[]
  onEdit: (s: Shelf) => void
  onDelete: (id: number) => void
}

export default function ShelfTable({
  shelves,
  onEdit,
  onDelete
}: Props) {

  return (

    <TableContainer component={Paper} sx={{ borderRadius: 3 }}>

      <Table>

        <TableHead>

          <TableRow>

            <TableCell>Kod</TableCell>
            <TableCell>Ad</TableCell>
            <TableCell>Zone</TableCell>
            <TableCell>Doluluk</TableCell>
            <TableCell>İşlem</TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {shelves.map(s => {

            const fill = (s.currentOccupancy / s.capacity) * 100

            return (

              <TableRow key={s.id}>

                <TableCell>{s.shelfCode}</TableCell>
                <TableCell>{s.shelfName}</TableCell>
                <TableCell>{s.zoneType}</TableCell>

                <TableCell>
                  <FillRateBar value={fill} />
                </TableCell>

                <TableCell>

                  <IconButton onClick={() => onEdit(s)}>
                    <EditIcon />
                  </IconButton>

                  <IconButton onClick={() => onDelete(s.id)}>
                    <DeleteIcon />
                  </IconButton>

                </TableCell>

              </TableRow>

            )
          })}

        </TableBody>

      </Table>

    </TableContainer>

  )
}