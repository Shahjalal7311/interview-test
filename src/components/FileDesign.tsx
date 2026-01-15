// components/FileDesign.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const PageItem = styled(Paper)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(2, 3),
  backgroundColor: '#f8f9fa',
  border: '1px solid #dee2e6',
  borderRadius: '6px',
  minWidth: '100px',
  cursor: 'default',
  transition: 'all 0.2s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
}));

const AllPagesItem = styled(PageItem)(({ theme }) => ({
  backgroundColor: '#e9ecef',
  fontWeight: 600,
}));

const DoneItem = styled(PageItem)(({ theme }) => ({
  backgroundColor: '#d4edda',
  color: '#155724',
  fontWeight: 600,
  borderColor: '#c3e6cb',
}));

const Container = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
  padding: theme.spacing(3),
  backgroundColor: 'white',
  borderRadius: '8px',
  maxWidth: '400px',
  margin: 'auto',
  boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
}));

const PageGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: theme.spacing(1.5),
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: 'repeat(4, 1fr)',
  },
}));

const FileDesign = () => {
  return (
    <Container>
      <Typography 
        variant="subtitle1" 
        fontWeight={600} 
        color="text.secondary"
        gutterBottom
      >
        All pages
      </Typography>
      
      <PageGrid>
        <AllPagesItem elevation={0}>
          <Typography fontWeight={600}>All pages</Typography>
        </AllPagesItem>
        
        <PageItem elevation={0}>
          <Typography>Page 1</Typography>
        </PageItem>
        
        <PageItem elevation={0}>
          <Typography>Page 2</Typography>
        </PageItem>
        
        <PageItem elevation={0}>
          <Typography>Page 3</Typography>
        </PageItem>
        
        <PageItem elevation={0}>
          <Typography>Page 4</Typography>
        </PageItem>
        
        <DoneItem elevation={0}>
          <Typography>Done</Typography>
        </DoneItem>
      </PageGrid>
      
      <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #eee' }}>
        <Typography variant="caption" color="text.secondary">
          Displaying all page items as per design
        </Typography>
      </Box>
    </Container>
  );
};

export default FileDesign;