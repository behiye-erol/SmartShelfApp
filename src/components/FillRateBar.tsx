import { LinearProgress, Box, Typography } from "@mui/material"

interface Props {
  value: number
}

export default function FillRateBar({ value }: Props) {

  let color: "success" | "warning" | "error" = "success"

  if (value > 80) color = "error"
  else if (value > 60) color = "warning"

  return (
    <Box sx={{ width: "100%" }}>

      <LinearProgress
        variant="determinate"
        value={value}
        color={color}
        sx={{
          height: 8,
          borderRadius: 5
        }}
      />

      <Typography variant="caption">
        {value.toFixed(0)} %
      </Typography>

    </Box>
  )
}