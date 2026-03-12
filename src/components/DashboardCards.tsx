import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box
} from "@mui/material"

import StorageIcon from "@mui/icons-material/Storage"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import BarChartIcon from "@mui/icons-material/BarChart"

import { Shelf } from "../types/Shelf"

interface Props {
  shelves: Shelf[]
}

export default function DashboardCards({ shelves }: Props) {

  const total = shelves.length

  const active = shelves.filter(s => s.isActive).length

  const avgFill =
    shelves.length === 0
      ? 0
      : shelves.reduce(
          (acc, s) => acc + s.currentOccupancy / s.capacity,
          0
        ) / shelves.length

  const cards = [
    {
      title: "Toplam Raf",
      value: total,
      icon: <StorageIcon fontSize="large" />
    },
    {
      title: "Aktif Raf",
      value: active,
      icon: <CheckCircleIcon fontSize="large" />
    },
    {
      title: "Ortalama Doluluk",
      value: `${(avgFill * 100).toFixed(0)} %`,
      icon: <BarChartIcon fontSize="large" />
    }
  ]

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {cards.map((card, i) => (

        <Grid item xs={12} md={4} key={i}>

          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": {
                boxShadow: 6,
                transform: "translateY(-3px)"
              }
            }}
          >

            <CardContent>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >

                <Box>

                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                  >
                    {card.title}
                  </Typography>

                  <Typography variant="h4">
                    {card.value}
                  </Typography>

                </Box>

                {card.icon}

              </Box>

            </CardContent>

          </Card>

        </Grid>

      ))}
    </Grid>
  )
}