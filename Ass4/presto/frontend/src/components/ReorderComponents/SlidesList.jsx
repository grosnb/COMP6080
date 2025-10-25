import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getPresentations, getStore } from '../../helper';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import SortableItem from './SortableItem';
import { Box } from '@mui/material';
import axios from 'axios';

// Component holding the slides of a slide deck list
const SlidesList = () => {
  const [activeId, setActiveId] = useState(null);
  const [items, setItems] = useState(['0', '1']);
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();

  const putStore = async (data) => {
    try {
      await axios.put('http://localhost:5005/store', { store: data }, {
        headers: {
          Authorization: token,
        }
      });
    } catch (err) {
      alert(err);
    }
  }

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
    console.log(event.active.id);
  };

  const handleDragEnd = async (event) => {
    setActiveId(null);
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = items.indexOf(active.id);
      const newIndex = items.indexOf(over.id);

      const store = await getStore(token);
      const fetchedPresentations = store.presentations;
      const currPres = fetchedPresentations.find((pres) => pres.id === id);
      const updatedIndices = arrayMove(items, oldIndex, newIndex);
      let slides = currPres.slideHistory[0];
      slides = arrayMove(slides, oldIndex, newIndex);
      currPres.slideHistory.unshift(slides);
      console.log(store);
      putStore(store);
      setItems(updatedIndices);
    }
  };

  const fetchData = async () => {
    try {
      const fetchedPresentations = await getPresentations(token);
      const currPres = fetchedPresentations.find((pres) => pres.id === id);
      if (currPres) {
        const arr = [];
        for (let i = 0; i < currPres.slideHistory[0].length; ++i) {
          arr.push(i.toString());
        }
        setItems([...arr]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [token]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
    >
      <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
        <Box
          sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <SortableContext items={items} strategy={rectSortingStrategy}>
            {items.map((id) => (
              <SortableItem key={id} pageNo={id} sortableId={id} />
            ))}
            <DragOverlay>
              {activeId
                ? (
                  <SortableItem pageNo={activeId} sortableId={activeId} />
                  )
                : null}
            </DragOverlay>
          </SortableContext>
        </Box>
      </Box>
    </DndContext>
  );
}

export default SlidesList;
