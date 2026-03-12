import { useEffect, useState } from "react"
import { Container, Typography } from "@mui/material"

import { fetchShelves } from "../api/shelfApi"
import { Shelf } from "../types/Shelf"

import DashboardCards from "../components/DashboardCards"
import ShelfFilters from "../components/ShelfFilters"
import ShelfTable from "../components/ShelfTable"

export default function SmartShelfManagement() {

  const [shelves, setShelves] = useState<Shelf[]>([])
  const [search, setSearch] = useState("")
  const [zoneType, setZoneType] = useState("")

  useEffect(() => {
    loadShelves()
  }, [search, zoneType])

  const loadShelves = async () => {

    const res = await fetchShelves(
      1,
      25,
      search,
      zoneType
    )

    setShelves(res.data)

  }

  return (

    <Container maxWidth="lg" sx={{ mt: 4 }}>

      <Typography
        variant="h4"
        sx={{
          mb: 3,
          fontWeight: 600
        }}
      >
        Smart Shelf Dashboard
      </Typography>

      <DashboardCards shelves={shelves} />

      <ShelfFilters
        search={search}
        setSearch={setSearch}
        zoneType={zoneType}
        setZoneType={setZoneType}
      />

      <ShelfTable
        shelves={shelves}
        onEdit={(s) => console.log("edit", s)}
        onDelete={(id) => console.log("delete", id)}
      />

    </Container>

  )
}