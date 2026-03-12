import { TextField, MenuItem, Grid } from "@mui/material"

interface Props {
  search: string
  setSearch: (v: string) => void
  zoneType: string
  setZoneType: (v: string) => void
}

export default function ShelfFilters({
  search,
  setSearch,
  zoneType,
  setZoneType
}: Props) {

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>

      <Grid item xs={12} md={6}>

        <TextField
          label="Raf Ara"
          fullWidth
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </Grid>

      <Grid item xs={12} md={6}>

        <TextField
          select
          label="Zone Type"
          fullWidth
          size="small"
          value={zoneType}
          onChange={(e) => setZoneType(e.target.value)}
        >

          <MenuItem value="">Hepsi</MenuItem>
          <MenuItem value="Zone A">Zone A</MenuItem>
          <MenuItem value="Zone B">Zone B</MenuItem>

        </TextField>

      </Grid>

    </Grid>
  )
}